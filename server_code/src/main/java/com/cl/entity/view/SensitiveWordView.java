package com.cl.entity.view;

import com.cl.entity.SensitiveWordEntity;

import com.baomidou.mybatisplus.annotation.TableName;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;
import java.math.BigDecimal;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 敏感词
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-01-23 17:50:33
 */
@TableName("sensitive_word")
public class SensitiveWordView  extends SensitiveWordEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public SensitiveWordView(){
	}
 
 	public SensitiveWordView(SensitiveWordEntity sensitiveWordEntity){
 	try {
			BeanUtils.copyProperties(sensitiveWordEntity,this);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
